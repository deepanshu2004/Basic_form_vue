import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";

createApp({
    data() {
        return {
            fname: "",
            lname: "",
            email: "",
            phone: "",
            city: "",
            gender: "",
            dob: "",
            language: [],
            address: "",

            users: [],
            displayUsers: [],

            fnameError: "",
            lnameError: "",
            emailError: "",
            phoneError: "",
            cityError: "",
            genderError: "",
            dobError: "",
            langError: "",
            addressError: "",

            submitted: false,
            activeTab: "form",
            editIndex: null,

            filters: {
                genders: [],
                cities: []
            },
            sortBy: "",
            isfilter: false
        };
    },

    methods: {
        addUser() {
            this.submitted = true;
            this.validateAll();
            if (this.hasError) return;

            const user = {
                fname: this.fname,
                lname: this.lname,
                email: this.email,
                phone: this.phone,
                city: this.city,
                gender: this.gender,
                dob: this.dob,
                language: [...this.language],
                address: this.address
            };

            if (this.editIndex !== null) {
                this.users.splice(this.editIndex, 1, user);
                this.editIndex = null;
            } else {
                this.users.push(user);
            }

            this.displayUsers = [...this.users];
            this.resetForm();
            this.activeTab = "data";
        },

        resetForm() {
            this.fname = "";
            this.lname = "";
            this.email = "";
            this.phone = "";
            this.city = "";
            this.gender = "";
            this.dob = "";
            this.language = [];
            this.address = "";

            this.fnameError = "";
            this.lnameError = "";
            this.emailError = "";
            this.phoneError = "";
            this.cityError = "";
            this.genderError = "";
            this.dobError = "";
            this.langError = "";
            this.addressError = "";

            this.submitted = false;
            this.editIndex = null;
        },

        editUser(index) {
            const u = this.tableUsers[index];
            const realIndex = this.users.indexOf(u);

            this.fname = u.fname;
            this.lname = u.lname;
            this.email = u.email;
            this.phone = u.phone;
            this.city = u.city;
            this.gender = u.gender;
            this.dob = u.dob;
            this.language = [...u.language];
            this.address = u.address;

            this.editIndex = realIndex;
            this.activeTab = "form";
        },

        deleteUser(index) {
            const u = this.tableUsers[index];
            const realIndex = this.users.indexOf(u);
            if (realIndex === this.editIndex) return;
            this.users.splice(realIndex, 1);
            this.displayUsers = [...this.users];
        },

        applyFilters() {
            this.isfilter = true;
            let result = [...this.users];

            if (this.filters.genders.length) {
                result = result.filter(u =>
                    this.filters.genders
                        .map(g => g.toLowerCase())
                        .includes(u.gender.toLowerCase())
                );
            }

            if (this.filters.cities.length) {
                result = result.filter(u =>
                    this.filters.cities.includes(u.city)
                );
            }

            this.displayUsers = result;
            this.applySort();
        },

        applySort() {
            const list = this.isfilter ? this.displayUsers : this.users;

            if (!this.sortBy) return;

            const sorted = [...list].sort((a, b) => {
                switch (this.sortBy) {
                    case "fname_asc": return a.fname.localeCompare(b.fname);
                    case "fname_desc": return b.fname.localeCompare(a.fname);
                    case "lname_asc": return a.lname.localeCompare(b.lname);
                    case "lname_desc": return b.lname.localeCompare(a.lname);
                    case "dob_old_new": return new Date(a.dob) - new Date(b.dob);
                    case "dob_new_old": return new Date(b.dob) - new Date(a.dob);
                    case "city_asc": return a.city.localeCompare(b.city);
                    case "city_desc": return b.city.localeCompare(a.city);
                    default: return 0;
                }
            });

            this.displayUsers = sorted;
            this.isfilter = true;
        },

        clearFilters() {
            this.isfilter = false;
            this.filters.genders = [];
            this.filters.cities = [];
            this.sortBy = "";
            this.displayUsers = [...this.users];
        },

        validateAll() {
            this.fnameError = !this.fname ? "First name required" : "";
            this.lnameError = !this.lname ? "Last name required" : "";
            this.emailError = !this.email ? "Email required" : "";
            this.phoneError = !this.phone ? "Phone required" : "";
            this.cityError = !this.city ? "City required" : "";
            this.genderError = !this.gender ? "Gender required" : "";
            this.dobError = !this.dob ? "DOB required" : "";
            this.langError = this.language.length === 0 ? "Select language" : "";
            this.addressError = !this.address ? "Address required" : "";
        }
    },

    computed: {
        hasError() {
            return Boolean(
                this.fnameError ||
                this.lnameError ||
                this.emailError ||
                this.phoneError ||
                this.cityError ||
                this.genderError ||
                this.dobError ||
                this.langError ||
                this.addressError
            );
        },

        tableUsers() {
            return this.isfilter ? this.displayUsers : this.users;
        }
    },

    watch: {
        fname(v) {
            if (!this.submitted) return;
            this.fnameError =
                v && v.length < 3 ? "Minimum 3 characters required" :
                    v && !/^[A-Za-z]+$/.test(v) ? "Only alphabets allowed" : "";
        },

        lname(v) {
            if (!this.submitted) return;
            this.lnameError =
                v && v.length < 3 ? "Minimum 3 characters required" :
                    v && !/^[A-Za-z]+$/.test(v) ? "Only alphabets allowed" : "";
        },

        email(v) {
            if (!this.submitted) return;
            this.emailError =
                v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Invalid email format" : "";
        },

        phone(v) {
            if (!this.submitted) return;
            this.phoneError =
                v && !/^[6-9]\d{9}$/.test(v) ? "Enter valid 10-digit number" : "";
        },

        dob(v) {
            if (!this.submitted || !v) return;
            const today = new Date();
            const bd = new Date(v);
            let age = today.getFullYear() - bd.getFullYear();
            const m = today.getMonth() - bd.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < bd.getDate())) age--;
            this.dobError = age > 100 || bd > today ? "Invalid DOB" : "";
        },

        language(v) {
            if (!this.submitted) return;
            this.langError = v.length === 0 ? "Select at least one language" : "";
        },

        address(v) {
            if (!this.submitted) return;
            this.addressError = v ? "" : "Address required";
        },

        city(v) {
            if (!this.submitted) return;
            this.cityError = v ? "" : "City required";
        },

        gender(v) {
            if (!this.submitted) return;
            this.genderError = v ? "" : "Gender required";
        }
    }
}).mount("#app");
