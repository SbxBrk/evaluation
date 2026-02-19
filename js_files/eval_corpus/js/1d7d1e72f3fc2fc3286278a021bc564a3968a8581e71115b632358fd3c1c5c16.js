
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
try { C3(); } catch (e) {}
FuzzerInjectionPoint(4);
new C3();
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f6(C3, "stringify");
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
function f12() {
FuzzerInjectionPoint(10);
    [536870912,4];
FuzzerInjectionPoint(11);
    for (let v15 = 0; v15 < 10; v15++) {
FuzzerInjectionPoint(12);
        v15 || v15;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    ([-6,536870889]).concat();
FuzzerInjectionPoint(15);
    class C19 {

    }
FuzzerInjectionPoint(17);
    try { C19.call("undefined"); } catch (e) {}
FuzzerInjectionPoint(18);
    const t17 = C19.constructor;
FuzzerInjectionPoint(19);
    t17();
FuzzerInjectionPoint(20);
    function f23() {
FuzzerInjectionPoint(21);
        const v24 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(22);
        v24[0] = v24;
FuzzerInjectionPoint(23);
        const v25 = v24[0];
FuzzerInjectionPoint(24);
        v25[0] = v25;
FuzzerInjectionPoint(25);
        v24[0];
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f23(128);
FuzzerInjectionPoint(28);
    %OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(29);
    return f12;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v28 = f12();
FuzzerInjectionPoint(32);
v28(v28);
FuzzerInjectionPoint(33);
f12();