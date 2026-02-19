
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-51020,-65535,15,22868,-4096];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Array().unshift();
FuzzerInjectionPoint(7);
    const v6 = [f2];
FuzzerInjectionPoint(8);
    const v7 = v6.length;
FuzzerInjectionPoint(9);
    v6.push(v1);
FuzzerInjectionPoint(10);
    const v14 = {

        m(a10, a11) {
FuzzerInjectionPoint(12);
            v0.f = v7;
FuzzerInjectionPoint(13);
            return v7;
FuzzerInjectionPoint(14);
        },

        valueOf(a13) {
FuzzerInjectionPoint(16);
            %VerifyType(v6);
FuzzerInjectionPoint(17);
            return a13;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return v14;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(25);
f2();