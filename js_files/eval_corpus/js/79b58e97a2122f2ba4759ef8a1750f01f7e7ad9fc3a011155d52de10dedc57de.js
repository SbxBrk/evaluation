
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v26 = {

    toString(a2, a3, a4, a5) {

        try { this.toLocaleString(); } catch (e) {}

        const v7 = [1000000000.0,-723239.5043403825,-5.0,2.220446049250313e-16];

        const v9 = new Uint16Array(4096);

        const v10 = v9.join(v7);

        const v11 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];

        function f12(a13, a14, a15, a16) {

            const v20 = {

                ...v11,

                set d(a18) {

                    +v10;

                },

                ...this,

            };

            ("TeAz").search();

            const v23 = v20.testRunner;

            try { v23.quit(); } catch (e) {}

            return this;

        }

        f12();

        return Uint16Array;

    },

};

v26.toString();