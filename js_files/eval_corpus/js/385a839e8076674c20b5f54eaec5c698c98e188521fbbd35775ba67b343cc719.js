
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
const v4 = new Uint8Array(v2, Uint16Array, Uint8Array);
FuzzerInjectionPoint(3);
function F6() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f8(a9) {
FuzzerInjectionPoint(6);
        const v11 = [-78320108,Int16Array];
FuzzerInjectionPoint(7);
        Reflect.apply(v4.slice, v2, v11);
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8(this);
FuzzerInjectionPoint(11);
    f8();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(13);
    f8();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F6();
FuzzerInjectionPoint(16);