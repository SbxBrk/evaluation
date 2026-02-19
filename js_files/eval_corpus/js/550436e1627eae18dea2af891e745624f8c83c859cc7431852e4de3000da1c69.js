
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return Uint16Array.prototype;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
this.constructor = f1;
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    const v7 = constructor();
FuzzerInjectionPoint(7);
    function f8(a9, a10) {
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    v7.constructor = f8;
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = ({ get: f5 }).get;
FuzzerInjectionPoint(14);
v12(this, v12);
FuzzerInjectionPoint(15);