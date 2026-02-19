
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Array();
FuzzerInjectionPoint(2);
try { v3.unshift(); } catch (e) {}
FuzzerInjectionPoint(3);
202 - 202;
FuzzerInjectionPoint(4);
new Uint32Array();
FuzzerInjectionPoint(5);
function F11() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    this.g = 127;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F11.arguments = F11;
FuzzerInjectionPoint(10);
new F11();
FuzzerInjectionPoint(11);
new F11();
FuzzerInjectionPoint(12);
function f17() {
FuzzerInjectionPoint(13);
    const v19 = ([4,-61572,9,1957989437,1073741824,128,-2]).keys();
FuzzerInjectionPoint(14);
    v19.toArray();
FuzzerInjectionPoint(15);
    v19[0] = v19;
FuzzerInjectionPoint(16);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(17);
        v19[0];
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v25 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(20);
    v25[0] = 1024;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f17();
FuzzerInjectionPoint(23);
f17();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(25);
f17();
FuzzerInjectionPoint(26);