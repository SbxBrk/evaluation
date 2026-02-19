
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-16 >>> -16;
FuzzerInjectionPoint(2);
const v9 = new Date();
FuzzerInjectionPoint(3);
v9.setSeconds();
FuzzerInjectionPoint(4);
let v13 = {};
FuzzerInjectionPoint(5);
function f14() {
FuzzerInjectionPoint(6);
    const v15 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    v15.toReversed();
FuzzerInjectionPoint(8);
    const v17 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(9);
    v17[2] = v17;
FuzzerInjectionPoint(10);
    const v18 = [54984];
FuzzerInjectionPoint(11);
    v17.concat(...v18, ...v18, ...v17, v18);
FuzzerInjectionPoint(12);
    for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(13);
        v20 / v20;
FuzzerInjectionPoint(14);
        const v22 = v15[v20];
FuzzerInjectionPoint(15);
        v13--;
FuzzerInjectionPoint(16);
        [v22];
FuzzerInjectionPoint(17);
        function f25(a26, a27, a28) {
FuzzerInjectionPoint(18);
            return f25;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    function f29(a30) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f29();
FuzzerInjectionPoint(24);
    const v33 = [-1742816516,-40008];
FuzzerInjectionPoint(25);
    const v34 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(26);
    const v35 = new WeakMap();
FuzzerInjectionPoint(27);
    function f36(a37, a38, a39) {
FuzzerInjectionPoint(28);
        const v40 = { [v35]: a38, d: v34, e: v33 };
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f14();
FuzzerInjectionPoint(32);
f14();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(34);
f14();
FuzzerInjectionPoint(35);