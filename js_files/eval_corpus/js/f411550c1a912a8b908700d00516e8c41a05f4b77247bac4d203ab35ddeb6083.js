
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("63515").constructor.fromCodePoint("63515").blink();
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    return f6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8) {
FuzzerInjectionPoint(6);
    gc();
FuzzerInjectionPoint(7);
    return a8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(10);
`4294967295${647512162n}1073741824${f6}bdP`;
FuzzerInjectionPoint(11);
v3.search();
FuzzerInjectionPoint(12);