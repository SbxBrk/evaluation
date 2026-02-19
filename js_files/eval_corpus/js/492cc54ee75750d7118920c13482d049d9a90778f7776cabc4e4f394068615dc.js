
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return Math.cos(9 / 1073741825);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
v1 &= v1;
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return Symbol;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f12(a13) {
FuzzerInjectionPoint(11);
    gc();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f11[Symbol.toPrimitive] = f12;
FuzzerInjectionPoint(14);
`4294967295${647512162n}1073741824${f11}bdP`;
FuzzerInjectionPoint(15);