
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /W/dsgi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a3.dotAll = a3;
FuzzerInjectionPoint(5);
    const v8 = {

        f: a3,

        105: a3,

        p(a6) {
FuzzerInjectionPoint(9);
            a6.exec(this, v1, this, v1, v0, a3);
FuzzerInjectionPoint(10);
            return f2;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    function F9(a11, a12, a13) {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    new F9(a3);
FuzzerInjectionPoint(17);
    return a4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2(v1);
FuzzerInjectionPoint(20);
const v16 = v0.__proto__;
FuzzerInjectionPoint(21);
f2(v16);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(23);
f2(v16);