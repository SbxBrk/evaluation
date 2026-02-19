
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(2);
    (-64538) ** v4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try { Array.from(); } catch (e) {}
FuzzerInjectionPoint(5);
[4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(7);
    const v12 = {};
FuzzerInjectionPoint(8);
    v12.e = v12;
FuzzerInjectionPoint(9);
    gc(v12);
FuzzerInjectionPoint(10);
    function f14() {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f15() {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v16 = [f14];
FuzzerInjectionPoint(15);
    class C17 extends f15 {

        static 268435441 = v16;

    }
FuzzerInjectionPoint(18);
}