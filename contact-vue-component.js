/**
 * Vue.js Contact Form Component for Stengarde Gård
 * This component can be used to replace the existing contact form
 *
 * Usage:
 * 1. Include Vue.js, vee-validate, and axios in your HTML
 * 2. Include this component file
 * 3. Mount the component to #contactform div
 *
 * Example HTML:
 * <div id="contactform"></div>
 *
 * Example JavaScript:
 * new Vue({
 *   el: '#contactform',
 *   components: {
 *     'contact-form': ContactFormComponent
 *   },
 *   template: '<contact-form url="./contact.php"></contact-form>'
 * });
 */

// Vue component using the same structure as the original
const ContactFormComponent = {
    name: "contact-form",
    template: `
        <div class="o-contactform">
            <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 147.63">
                <title>test</title>
                <path d="M0,51.63l48,10.7c48,10.3,144,32.3,240,16,96-15.7,192-69.7,288-69.4,96-.3,192,53.7,288,64,96,10.7,192-21.3,288-16,96,5.7,192,47.7,240,69.4l48,21.3V0L0,.49Z" />
            </svg>

            <div class="container">
                <div class="row">
                    <ValidationObserver v-slot="{ invalid }">
                        <form action class="c-contactform" @submit.prevent="onSubmit">
                            <h2 class="c-contactform__title">Skicka meddelande</h2>

                            <div :class="{'c-contactform__sent':sent}">
                                <div class="c-contactform__row">
                                    <ValidationProvider
                                        rules="required"
                                        v-slot="{ errors }"
                                        mode="eager"
                                        name="namn"
                                    >
                                        <input
                                            v-model="form.name"
                                            type="text"
                                            placeholder="Namn"
                                            class="c-contactform__input c-contactform__field"
                                        />
                                        <span v-if="errors[0]" class="error">{{ errors[0] }}</span>
                                    </ValidationProvider>
                                </div>

                                <div class="c-contactform__row">
                                    <ValidationProvider
                                        rules="required|email"
                                        v-slot="{ errors }"
                                        mode="eager"
                                        name="email"
                                    >
                                        <input
                                            v-model="form.email"
                                            placeholder="Email"
                                            type="text"
                                            class="c-contactform__input c-contactform__field"
                                        />
                                        <span v-if="errors[0]" class="error">{{ errors[0] }}</span>
                                    </ValidationProvider>
                                </div>

                                <div class="c-contactform__row">
                                    <ValidationProvider
                                        rules="required"
                                        v-slot="{ errors }"
                                        mode="eager"
                                        name="ämne"
                                    >
                                        <select
                                            v-model="form.subject"
                                            class="c-contactform__select c-contactform__field"
                                        >
                                            <option value="" disabled>Ämne</option>
                                            <option value="Köpa ost">Köpa Ost</option>
                                            <option value="Övrigt">Övrigt</option>
                                        </select>
                                        <span v-if="errors[0]" class="error">{{ errors[0] }}</span>
                                    </ValidationProvider>
                                </div>

                                <div class="c-contactform__row">
                                    <ValidationProvider
                                        rules="required"
                                        v-slot="{ errors }"
                                        name="meddelande"
                                        mode="aggressive"
                                    >
                                        <textarea
                                            v-model="form.message"
                                            placeholder="Meddelande"
                                            class="c-contactform__textarea c-contactform__field"
                                            cols="30"
                                            rows="10"
                                        ></textarea>
                                        <span v-if="errors[0]" class="error">{{ errors[0] }}</span>
                                    </ValidationProvider>
                                </div>

                                <div class="c-contactform__row c-contactform__row--button">
                                    <button
                                        v-if="!sent"
                                        class="c-button c-button--round c-button--pink"
                                        type="submit"
                                        :disabled="invalid || loading"
                                    >
                                        {{ loading ? 'Skickar...' : 'Skicka' }}
                                    </button>

                                    <div v-if="sent" class="success-message">
                                        Tack! Ditt meddelande är mottaget och vi återkommer snarast till dig!
                                    </div>
                                </div>
                            </div>
                        </form>
                    </ValidationObserver>
                </div>
            </div>
        </div>
    `,
    props: {
        url: {
            type: String,
            required: true,
            default: './contact.php'
        }
    },
    data() {
        return {
            loading: false,
            sent: false,
            form: {
                name: "",
                email: "",
                message: "",
                subject: ""
            },
            onErrorMessage: "Oops! Något är fel, se över den information du lämnat så att alla fält är korrekt ifyllda!",
            onSuccessMessage: "Tack! Ditt meddelande är mottaget och vi återkommer snarast till dig!"
        };
    },
    methods: {
        onSubmit() {
            this.saveForm();
        },

        async saveForm() {
            if (this.loading) return;

            this.loading = true;

            try {
                const response = await axios.post(this.url, this.form, {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                if (!response.data.success) {
                    this.showToast(this.onErrorMessage, 'error');
                } else {
                    this.showToast(this.onSuccessMessage, 'success');
                    this.sent = true;
                    this.resetForm();
                }
            } catch (error) {
                console.error('Contact form error:', error);
                this.showToast(this.onErrorMessage, 'error');
            } finally {
                this.loading = false;
            }
        },

        showToast(message, type) {
            // If vue-toasted is available, use it
            if (this.$toasted) {
                const toastOptions = {
                    theme: type === 'success' ? "toasted-primary" : "bubble",
                    position: "top-center",
                    duration: 5000
                };
                this.$toasted.show(message, toastOptions);
            } else {
                // Fallback to browser alert or console
                alert(message);
            }
        },

        resetForm() {
            this.form = {
                name: "",
                email: "",
                message: "",
                subject: ""
            };
        }
    }
};

// If running in a browser environment, set up validation rules
if (typeof window !== 'undefined' && window.VeeValidate) {
    const { ValidationObserver, ValidationProvider, extend, localize } = VeeValidate;

    // Import validation rules
    Object.keys(VeeValidateRules).forEach(rule => {
        extend(rule, VeeValidateRules[rule]);
    });

    // Localize to Swedish
    localize("sv", {
        messages: {
            required: "Fältet {_field_} är obligatoriskt",
            email: "Fältet {_field_} måste vara en giltig e-postadress"
        }
    });

    // Register components globally
    Vue.component('ValidationObserver', ValidationObserver);
    Vue.component('ValidationProvider', ValidationProvider);
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ContactFormComponent;
}