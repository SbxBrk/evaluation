
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v3 = [268435456,1575558225,37116,-246750009,-2147483647,536870912,47033,1024,-333751300,-4294967297];
FuzzerInjectionPoint(6);
    const v4 = [-1373704668,127,1981834245,536870887,536870889,848808726,-55271,31306,-5877,-1073741824];
FuzzerInjectionPoint(7);
    class C5 {

    }
FuzzerInjectionPoint(9);
    const v6 = new C5();
FuzzerInjectionPoint(10);
    function f7(a8) {
FuzzerInjectionPoint(11);
        return a8;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    let v9 = {};
FuzzerInjectionPoint(14);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(15);
        v9--;
FuzzerInjectionPoint(16);
        function f12(a13, a14, a15) {
FuzzerInjectionPoint(17);
            return f0;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    new C5(v6, v4);
FuzzerInjectionPoint(21);
    const v21 = {

        [v3](a18, a19, a20) {
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    f1.constructor = f7;
FuzzerInjectionPoint(26);
    function f22(a23, a24, a25) {
FuzzerInjectionPoint(27);
        return a25;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    return f22(v21, f0, v21);
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0();
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(34);
f0();