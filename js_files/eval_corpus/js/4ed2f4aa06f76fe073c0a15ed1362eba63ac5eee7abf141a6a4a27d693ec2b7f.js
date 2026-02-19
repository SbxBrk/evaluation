
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(5);
const v4 = constructor();
FuzzerInjectionPoint(6);
v4[Symbol] = f0;
FuzzerInjectionPoint(7);
function F6(a8, a9, a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    function f11(a12) {
FuzzerInjectionPoint(10);
        return a8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    a8.toString = f11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = new F6(v2);
FuzzerInjectionPoint(15);
const t14 = v13.constructor;
FuzzerInjectionPoint(16);
new t14(v4, constructor);
FuzzerInjectionPoint(17);