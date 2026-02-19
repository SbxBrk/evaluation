
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    function F5() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v7 = 0;
FuzzerInjectionPoint(6);
    while ((() => {
FuzzerInjectionPoint(7);
            const v9 = v7 < 30271;
FuzzerInjectionPoint(8);
            const v11 = {

                valueOf() {
FuzzerInjectionPoint(10);
                    return v9;
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            return v9;
FuzzerInjectionPoint(14);
        })()) {
FuzzerInjectionPoint(15);
        F5 || Uint8ClampedArray;
FuzzerInjectionPoint(16);
        v7++;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2();