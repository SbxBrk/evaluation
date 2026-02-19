
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
let v1 = undefined;
FuzzerInjectionPoint(4);
v1 = { a: f0 };
FuzzerInjectionPoint(5);
[];
FuzzerInjectionPoint(6);
-7;
FuzzerInjectionPoint(7);
new Uint16Array();
FuzzerInjectionPoint(8);
new Int32Array();
FuzzerInjectionPoint(9);
function f12() {
FuzzerInjectionPoint(10);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    const v14 = v13.toReversed();
FuzzerInjectionPoint(12);
    const v15 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(13);
    const v16 = [54984];
FuzzerInjectionPoint(14);
    v15.concat(...v16, ...v16, ...v15, v16);
FuzzerInjectionPoint(15);
    for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(16);
        v18 != v18;
FuzzerInjectionPoint(17);
        for (const v21 in -19482) {
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        function f22(a23, a24, a25) {
FuzzerInjectionPoint(20);
            return f22;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f26(a27) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f26();
FuzzerInjectionPoint(26);
    const v30 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(27);
    function f31(a32, a33, a34) {
FuzzerInjectionPoint(28);
        const v35 = { [WeakMap]: a33, d: v30 };
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f31(v14, v13);
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f12();
FuzzerInjectionPoint(33);
f12();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(35);
f12();
FuzzerInjectionPoint(36);