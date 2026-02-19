
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array();
FuzzerInjectionPoint(2);
const v2 = [5.0,-3.2768578788399623,9.676660366354276e+307,-5.0,0.3211966357638052,0.7603320987122528];
FuzzerInjectionPoint(3);
const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    function F7(a9, a10, a11) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { F7.apply(1e-15, v1); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(11);
v2[v4];
FuzzerInjectionPoint(12);