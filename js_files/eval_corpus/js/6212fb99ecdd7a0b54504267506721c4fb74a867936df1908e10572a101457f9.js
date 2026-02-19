
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return (-Infinity).toLocaleString();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Int16Array.valueOf = f4;
FuzzerInjectionPoint(6);
try {
FuzzerInjectionPoint(7);
    eval("sign");
FuzzerInjectionPoint(8);
} catch(e11) {
FuzzerInjectionPoint(9);
    function f12(a13) {
FuzzerInjectionPoint(10);
        return v2.length;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    e11[Symbol.toPrimitive] = f12;
FuzzerInjectionPoint(13);
    Date.parse(e11 += Int16Array);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);