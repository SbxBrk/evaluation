
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /W/dsgi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = a3.flags;
FuzzerInjectionPoint(5);
    a3.dotAll = a3;
FuzzerInjectionPoint(6);
    const v12 = {

        p(a7) {
FuzzerInjectionPoint(8);
            a7.exec(this, v1, this, v1, v0, a3);
FuzzerInjectionPoint(9);
            return 54397;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    function F13(a15, a16, a17) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
        v5.dotAll;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    new F13(a3);
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2(v1);
FuzzerInjectionPoint(20);
f2(v0.__proto__);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(22);
f2(v1);
FuzzerInjectionPoint(23);
-9223372036854775807 >>> -9223372036854775807;