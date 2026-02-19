
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v3 = 4096;
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    return F1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C5 extends f4 {

}
FuzzerInjectionPoint(10);
function f6() {
FuzzerInjectionPoint(11);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
    class C9 {

    }
FuzzerInjectionPoint(14);
    function f10() {
FuzzerInjectionPoint(15);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(16);
            return a13;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        class C15 {

            [C9] = f11;

        }
FuzzerInjectionPoint(21);
        return C5;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f10();
FuzzerInjectionPoint(24);
    f10();
FuzzerInjectionPoint(25);
    f10();
FuzzerInjectionPoint(26);
    const v19 = v8.at();
FuzzerInjectionPoint(27);
    const v20 = v19 >> v19;
FuzzerInjectionPoint(28);
    v3 = -163530867;
FuzzerInjectionPoint(29);
    try { new Symbol(v19); } catch (e) {}
FuzzerInjectionPoint(30);
    try { C5.clear(F1, 1386896973, v20); } catch (e) {}
FuzzerInjectionPoint(31);
    return f10;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f6();
FuzzerInjectionPoint(34);
f6();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(36);
f6();