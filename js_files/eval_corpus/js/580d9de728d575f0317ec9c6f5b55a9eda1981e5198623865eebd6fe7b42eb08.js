
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(3);
    const v7 = {

        valueOf() {
FuzzerInjectionPoint(5);
            const t0 = "dNd";
FuzzerInjectionPoint(6);
            t0[2699094064] -= v0;
FuzzerInjectionPoint(7);
            function F4() {
FuzzerInjectionPoint(8);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            class C6 extends F4 {

                static #h;

            }
FuzzerInjectionPoint(13);
            return v0;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v7.valueOf(v1);
FuzzerInjectionPoint(17);
}