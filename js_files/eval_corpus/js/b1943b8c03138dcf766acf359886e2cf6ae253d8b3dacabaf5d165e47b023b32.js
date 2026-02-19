
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(5);
        class C3 {

            toString() {
FuzzerInjectionPoint(7);
                super[this];
FuzzerInjectionPoint(8);
            }

        }
FuzzerInjectionPoint(10);
        C1 & v2;
FuzzerInjectionPoint(11);
        class C8 extends WeakMap {

        }
FuzzerInjectionPoint(13);
        with (C8) {
FuzzerInjectionPoint(14);
            try { source(); } catch (e) {}
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();