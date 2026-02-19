
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
const v3 = [];
FuzzerInjectionPoint(3);
for (let v4 = 0; v4 < 100; v4++) {
FuzzerInjectionPoint(4);
    const v22 = {

        [v3]: 3.0,

        d: v2,

        ...v3,

        valueOf() {
FuzzerInjectionPoint(9);
            try { this.reverse(); } catch (e) {}
FuzzerInjectionPoint(10);
            function f10() {
FuzzerInjectionPoint(11);
                let v13 = ~[536870912,4];
FuzzerInjectionPoint(12);
                let v14 = 0;
FuzzerInjectionPoint(13);
                do {
FuzzerInjectionPoint(14);
                    const t5 = 6.809690776979981;
FuzzerInjectionPoint(15);
                    t5[2] = 6.809690776979981;
FuzzerInjectionPoint(16);
                    v13 += 127;
FuzzerInjectionPoint(17);
                    Math.f = v14;
FuzzerInjectionPoint(18);
                    v14++;
FuzzerInjectionPoint(19);
                } while (v14 < 1)
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            f10();
FuzzerInjectionPoint(22);
            f10();
FuzzerInjectionPoint(23);
            f10();
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v22.valueOf(v22, v22);
FuzzerInjectionPoint(27);
}