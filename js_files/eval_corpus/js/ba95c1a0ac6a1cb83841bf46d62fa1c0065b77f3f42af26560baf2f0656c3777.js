
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /W/dsgi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = { __proto__: v1 };
FuzzerInjectionPoint(5);
    v5[105] = v5;
FuzzerInjectionPoint(6);
    function F6(a8, a9, a10) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        a8.b = a8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    new F6(v1);
FuzzerInjectionPoint(11);
    return a4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
const t12 = v0.__proto__;
FuzzerInjectionPoint(15);
t12.c = f2;
FuzzerInjectionPoint(16);