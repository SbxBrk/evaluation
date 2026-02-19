
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    toString(a1, a2, a3, a4) {

        let v5;

        try { v5 = this.toString(this, this, a4); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            const v11 = /Jqxn[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]*/mvsy;

            const v13 = ({ ...this }).testRunner;

            return v13.quit(v13, f6, v11, a3);

        }

        f6(f6, v5, a4, a4);

        return a1;

    },

};

v16.toString();