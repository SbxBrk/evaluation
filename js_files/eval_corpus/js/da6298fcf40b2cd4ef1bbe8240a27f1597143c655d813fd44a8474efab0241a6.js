
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array();
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    let v9 = 5;
FuzzerInjectionPoint(4);
    v9--;
FuzzerInjectionPoint(5);
    class C11 {

    }
FuzzerInjectionPoint(7);
    new C11();
FuzzerInjectionPoint(8);
    const v13 = new C11();
FuzzerInjectionPoint(9);
    try { v13(); } catch (e) {}
FuzzerInjectionPoint(10);
    function f15() {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    try { new f15(); } catch (e) {}
FuzzerInjectionPoint(13);
    let v17 = f15();
FuzzerInjectionPoint(14);
    [-865879.4747004735];
FuzzerInjectionPoint(15);
    function f19() {
FuzzerInjectionPoint(16);
        const v20 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
        v20 || v20;
FuzzerInjectionPoint(18);
        for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(19);
            v17--;
FuzzerInjectionPoint(20);
            [];
FuzzerInjectionPoint(21);
            try { v20.map(C11); } catch (e) {}
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        const v29 = {

            set b(a28) {
FuzzerInjectionPoint(25);
            },

        };
FuzzerInjectionPoint(27);
        Symbol.description;
FuzzerInjectionPoint(28);
        Symbol.for();
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f19();
FuzzerInjectionPoint(31);
    const v36 = { 10: 1172 };
FuzzerInjectionPoint(32);
    try { v36(); } catch (e) {}
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f5();
FuzzerInjectionPoint(35);
f5();
FuzzerInjectionPoint(36);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(37);
f5();