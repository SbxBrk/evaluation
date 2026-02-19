
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F0();
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    for (const v7 in v4) {
FuzzerInjectionPoint(8);
        for (let [i11, i12] = (() => {
FuzzerInjectionPoint(9);
                let v9 = 10;
FuzzerInjectionPoint(10);
                v9--;
FuzzerInjectionPoint(11);
                return [0, v9];
FuzzerInjectionPoint(12);
            })();

            (() => {
FuzzerInjectionPoint(14);
                function f13() {
FuzzerInjectionPoint(15);
                    return F0;
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
                return i11;
FuzzerInjectionPoint(18);
            })();

            ) {
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return v4;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f5(F0);
FuzzerInjectionPoint(25);
f5();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(27);
f5();