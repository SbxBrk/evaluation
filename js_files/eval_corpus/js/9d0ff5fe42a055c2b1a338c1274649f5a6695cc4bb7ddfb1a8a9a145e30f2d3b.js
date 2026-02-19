
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        function f5() {
FuzzerInjectionPoint(5);
            class C6 {

            }
FuzzerInjectionPoint(7);
            with (Symbol) {
FuzzerInjectionPoint(8);
                typeof C6;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        v4.valueOf = f5;
FuzzerInjectionPoint(12);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(13);
            v4 + v4;
FuzzerInjectionPoint(14);
            try { v4.o(); } catch (e) {}
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return f3;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const t17 = f3();
FuzzerInjectionPoint(19);
    t17();
FuzzerInjectionPoint(20);
    return f3;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
const t21 = f0();
FuzzerInjectionPoint(24);
t21();