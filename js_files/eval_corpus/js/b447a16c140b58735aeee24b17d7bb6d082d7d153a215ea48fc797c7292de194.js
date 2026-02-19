
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return (-Infinity).toLocaleString();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int16Array.valueOf = f2;
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    eval("sign");
FuzzerInjectionPoint(7);
} catch(e9) {
FuzzerInjectionPoint(8);
    function f10(a11) {
FuzzerInjectionPoint(9);
        return Array.length;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    e9[Symbol.toPrimitive] = f10;
FuzzerInjectionPoint(12);
    Date.parse(e9 += Int16Array);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);