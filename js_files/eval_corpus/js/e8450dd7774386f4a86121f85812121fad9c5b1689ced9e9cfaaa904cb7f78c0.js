
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = 1024;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F2();
FuzzerInjectionPoint(6);
const v5 = new F2();
FuzzerInjectionPoint(7);
const v6 = [0.679041317187774,-853844.685202511,0.3128148896200086,-7.744861363870103e+305,-1000.0,0.0,1000.0];
FuzzerInjectionPoint(8);
function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(9);
    function f13(a14, a15) {
FuzzerInjectionPoint(10);
        return -4294967296;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(a12, "constructor", { writable: true, configurable: true, value: f13 });
FuzzerInjectionPoint(13);
    a9.a = -4294967296;
FuzzerInjectionPoint(14);
    return f13;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f8(v5, F2, 1000n, v5);
FuzzerInjectionPoint(17);
f8(v5, v6, 1000n, v4);
FuzzerInjectionPoint(18);