
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    function F6() {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let v8 = 4096;
FuzzerInjectionPoint(8);
    function f9() {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    class C10 extends f9 {

    }
FuzzerInjectionPoint(12);
    function f11() {
FuzzerInjectionPoint(13);
        const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
        class C14 {

        }
FuzzerInjectionPoint(16);
        function f15() {
FuzzerInjectionPoint(17);
            function f16(a17, a18, a19) {
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            class C20 {

                [C14] = f16;

            }
FuzzerInjectionPoint(22);
            return C10;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        f15();
FuzzerInjectionPoint(25);
        f15();
FuzzerInjectionPoint(26);
        f15();
FuzzerInjectionPoint(27);
        const v24 = v13.at();
FuzzerInjectionPoint(28);
        const v25 = v24 >> v24;
FuzzerInjectionPoint(29);
        v8 = -163530867;
FuzzerInjectionPoint(30);
        try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(31);
        try { C10.clear(F6, 1386896973, v25); } catch (e) {}
FuzzerInjectionPoint(32);
        return f15;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    f11();
FuzzerInjectionPoint(35);
    f11();
FuzzerInjectionPoint(36);
    a3[16] = a3;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f2(C1);
FuzzerInjectionPoint(39);
class C32 {

    constructor(a34, a35) {
FuzzerInjectionPoint(41);
        f2(this);
FuzzerInjectionPoint(42);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(43);
        f2(this);
FuzzerInjectionPoint(44);
    }

}
FuzzerInjectionPoint(46);
class C39 {

}
FuzzerInjectionPoint(48);
function F40(a42, a43, a44) {
FuzzerInjectionPoint(49);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
new C32();