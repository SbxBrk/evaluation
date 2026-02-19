
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        function F6() {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        class C9 {

            constructor(a11) {
FuzzerInjectionPoint(11);
                try { new F6(...a11, F6); } catch (e) {}
FuzzerInjectionPoint(12);
            }

        }
FuzzerInjectionPoint(14);
        new C9();
FuzzerInjectionPoint(15);
        function f14(a15, a16) {
FuzzerInjectionPoint(16);
            for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(17);
                const v19 = %WasmStruct();
FuzzerInjectionPoint(18);
                try { new f1(v19, v18, v5, v18, v19, ...v5); } catch (e) {}
FuzzerInjectionPoint(19);
                v18++;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        f14();
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f3();
FuzzerInjectionPoint(26);
f3();
FuzzerInjectionPoint(27);
f3();