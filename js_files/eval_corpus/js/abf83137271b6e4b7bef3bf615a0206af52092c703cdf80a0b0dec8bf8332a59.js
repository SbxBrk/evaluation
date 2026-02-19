
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array();
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
        [v6];
FuzzerInjectionPoint(6);
        function f9() {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        class C10 extends f9 {

            #d = f9;

        }
FuzzerInjectionPoint(11);
        const v11 = new C10();
FuzzerInjectionPoint(12);
        v11.constructor = f9;
FuzzerInjectionPoint(13);
        const v12 = v11?.constructor;
FuzzerInjectionPoint(14);
        const v13 = { ...v11 };
FuzzerInjectionPoint(15);
        v13.a = v12;
FuzzerInjectionPoint(16);
        v13.a = v13;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v6;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v14 = f5();
FuzzerInjectionPoint(21);
try { v14.keys(); } catch (e) {}
FuzzerInjectionPoint(22);
f5();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(24);
f5();