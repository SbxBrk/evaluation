
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
const v2 = [1000000000.0,-1.7976931348623157e+308,-4.265452387623549,-5.0,0.08796347268068905];
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    function f7(a8, a9) {
FuzzerInjectionPoint(8);
        v2.__proto__ = v1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f10(a11) {
FuzzerInjectionPoint(13);
    return a11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(f3, Symbol.species, { get: f6, set: f10 });
FuzzerInjectionPoint(16);
v2.constructor = f3;
FuzzerInjectionPoint(17);
v2.concat(v2);
FuzzerInjectionPoint(18);