
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 0;
FuzzerInjectionPoint(2);
v2--;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f4.g = f4;
FuzzerInjectionPoint(6);
f4.h = f4;
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    function f6(a7, a8) {
FuzzerInjectionPoint(9);
        f6--;
FuzzerInjectionPoint(10);
        a8 | a8;
FuzzerInjectionPoint(11);
        const v11 = {};
FuzzerInjectionPoint(12);
        try { v11(); } catch (e) {}
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v15 = new Uint8Array(255);
FuzzerInjectionPoint(15);
    v15.find(f6);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);