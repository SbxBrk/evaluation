
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F3();
FuzzerInjectionPoint(6);
new Uint8Array();
FuzzerInjectionPoint(7);
new Uint16Array();
FuzzerInjectionPoint(8);
new Set();
FuzzerInjectionPoint(9);
for (const v15 of "execution") {
FuzzerInjectionPoint(10);
    const v19 = { execution: 2.2250738585072014e-308, type: "minor" };
FuzzerInjectionPoint(11);
    gc("async");
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f25() {
FuzzerInjectionPoint(14);
    return 0.7612204307798802;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
class C28 {

    static {
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
for (let i = 0; i < 1000; i++) {
FuzzerInjectionPoint(21);
    0 < 3;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
function F33(a35, a36) {
FuzzerInjectionPoint(24);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
    class C37 {

    }
FuzzerInjectionPoint(27);
    class C38 extends C37 {

    }
FuzzerInjectionPoint(29);
}