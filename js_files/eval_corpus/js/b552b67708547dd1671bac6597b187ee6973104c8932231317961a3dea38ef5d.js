
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    class C7 extends Array {

        constructor(a9, a10) {
FuzzerInjectionPoint(5);
            super(2018);
FuzzerInjectionPoint(6);
            try { a9(a9, a9); } catch (e) {}
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    const v12 = new C7();
FuzzerInjectionPoint(10);
    v12.concat(v12, C7);
FuzzerInjectionPoint(11);
    return 2018;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v2.valueOf = f3;
FuzzerInjectionPoint(14);
v2[984] = v2;