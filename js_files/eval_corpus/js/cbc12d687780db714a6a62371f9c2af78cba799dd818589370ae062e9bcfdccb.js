
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array();
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    if (!f6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    ([4,-61572,9,1957989437,1073741824,128,-2]).at();
FuzzerInjectionPoint(8);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v13 = {

        get f() {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    try { new Symbol(undefined); } catch (e) {}
FuzzerInjectionPoint(15);
    function f17(a18, a19) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    for (const v20 in f17) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    try { (1).join(); } catch (e) {}
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f7();
FuzzerInjectionPoint(22);
f7();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(24);
f7();