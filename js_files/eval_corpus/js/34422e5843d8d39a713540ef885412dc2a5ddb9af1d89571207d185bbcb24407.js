
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /W/dsgi;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v7 = {

        p(a5) {
FuzzerInjectionPoint(5);
            return a5.exec(this, v0, this);
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    let v8;
FuzzerInjectionPoint(9);
    try { v8 = v7.p(a3); } catch (e) {}
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f1();
FuzzerInjectionPoint(13);
const v10 = f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(v10, v9);