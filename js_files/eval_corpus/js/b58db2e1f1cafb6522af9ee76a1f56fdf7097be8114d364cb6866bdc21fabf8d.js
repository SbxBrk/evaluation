
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = v2.toReversed();
FuzzerInjectionPoint(4);
    const v4 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(5);
    const v5 = [54984];
FuzzerInjectionPoint(6);
    v4.concat(...v5, ...v5);
FuzzerInjectionPoint(7);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(8);
        for (const v9 in -19482) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(11);
            return a13;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f14(a15) {
FuzzerInjectionPoint(15);
        return f1;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f14(v4);
FuzzerInjectionPoint(18);
    const v17 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(19);
    function f18(a19, a20, a21) {
FuzzerInjectionPoint(20);
        const v22 = { d: v17 };
FuzzerInjectionPoint(21);
        return a21;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f18(v3, v2);
FuzzerInjectionPoint(24);
    function f24(a25) {
FuzzerInjectionPoint(25);
        return v3;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    class C26 extends f24 {

        static [null];

    }
FuzzerInjectionPoint(30);
    return f1;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f1();
FuzzerInjectionPoint(33);
f1();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(35);
f1();