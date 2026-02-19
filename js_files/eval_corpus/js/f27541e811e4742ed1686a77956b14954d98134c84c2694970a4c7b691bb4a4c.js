
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a3[16] = a3;
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        return a4;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function F7() {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    let v9 = 4096;
FuzzerInjectionPoint(12);
    function f10() {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    class C11 extends f10 {

    }
FuzzerInjectionPoint(16);
    function f12() {
FuzzerInjectionPoint(17);
        const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(18);
        class C15 {

        }
FuzzerInjectionPoint(20);
        function f16() {
FuzzerInjectionPoint(21);
            function f17(a18, a19, a20) {
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            class C21 {

                [C15] = f17;

            }
FuzzerInjectionPoint(26);
            return C15;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f16();
FuzzerInjectionPoint(29);
        f16();
FuzzerInjectionPoint(30);
        f16();
FuzzerInjectionPoint(31);
        const v25 = v14.at();
FuzzerInjectionPoint(32);
        v25 >> v25;
FuzzerInjectionPoint(33);
        v9 = -163530867;
FuzzerInjectionPoint(34);
        try { Symbol(v25); } catch (e) {}
FuzzerInjectionPoint(35);
        try { C11.clear(F7, 1386896973, 64); } catch (e) {}
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    f12();
FuzzerInjectionPoint(38);
    f12();
FuzzerInjectionPoint(39);
    [f2];
FuzzerInjectionPoint(40);
    const v35 = {

        set e(a34) {
FuzzerInjectionPoint(42);
        },

    };
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v36 = f2(C1);
FuzzerInjectionPoint(46);
class C37 {

    constructor(a39, a40) {
FuzzerInjectionPoint(48);
        f2(this);
FuzzerInjectionPoint(49);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(50);
        f2(this);
FuzzerInjectionPoint(51);
    }

}
FuzzerInjectionPoint(53);
new C37(C1, v36);