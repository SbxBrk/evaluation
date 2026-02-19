
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[54794,-16];
FuzzerInjectionPoint(2);
[3,12,257];
FuzzerInjectionPoint(3);
const t0 = [65536,10000,-1073741824,591539858];
FuzzerInjectionPoint(4);
t0.length = 1;
FuzzerInjectionPoint(5);
try { (257).find(); } catch (e) {}
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    ("-4096").toLocaleUpperCase();
FuzzerInjectionPoint(10);
    const v18 = new Uint16Array(6);
FuzzerInjectionPoint(11);
    v18[3];
FuzzerInjectionPoint(12);
    function f22(a23) {
FuzzerInjectionPoint(13);
        const v24 = {};
FuzzerInjectionPoint(14);
        try {
FuzzerInjectionPoint(15);
            return 9007199254740991;
FuzzerInjectionPoint(16);
        } catch(e26) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f22(-4294967295);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f11();
FuzzerInjectionPoint(22);
f11();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(24);
f11();
FuzzerInjectionPoint(25);