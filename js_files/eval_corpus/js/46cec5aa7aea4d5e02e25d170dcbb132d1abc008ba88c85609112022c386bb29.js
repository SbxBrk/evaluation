
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
v0 = {};
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    const v5 = v4.toReversed();
FuzzerInjectionPoint(6);
    const v6 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(7);
    const v7 = [54984];
FuzzerInjectionPoint(8);
    const v8 = v6.concat(...v7, ...v7);
FuzzerInjectionPoint(9);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
        for (const v11 in -19482) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        v5.push(v8);
FuzzerInjectionPoint(13);
        v0.a;
FuzzerInjectionPoint(14);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(15);
            return v4;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v19 = [{ 1073741825: 2.220446049250313e-16 }];
FuzzerInjectionPoint(18);
        constructor(constructor, v19, v19);
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    function f22(a23) {
FuzzerInjectionPoint(21);
        return v6;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f22();
FuzzerInjectionPoint(24);
    function f25(a26, a27, a28) {
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f25(v5, v4);
FuzzerInjectionPoint(27);
    return f22;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f3();
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(32);
f3();
FuzzerInjectionPoint(33);