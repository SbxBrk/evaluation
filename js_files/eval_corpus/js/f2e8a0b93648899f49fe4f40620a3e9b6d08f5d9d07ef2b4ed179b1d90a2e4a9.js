
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v3 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(6);
    const v4 = v3.call(v0);
FuzzerInjectionPoint(7);
    const v5 = [f1];
FuzzerInjectionPoint(8);
    v5.push(v4);
FuzzerInjectionPoint(9);
    const v9 = {

        valueOf(a8) {
FuzzerInjectionPoint(11);
            %VerifyType(v5);
FuzzerInjectionPoint(12);
            return v3;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();