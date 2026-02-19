
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -201;
FuzzerInjectionPoint(2);
const v2 = /[\0]+/usgy;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v10 = v2 ^ "e";
FuzzerInjectionPoint(8);
    const v11 = new F4(v2, v10, v10, v10);
FuzzerInjectionPoint(9);
    const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    const v13 = v12.join();
FuzzerInjectionPoint(11);
    const v14 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(12);
    const v15 = [54984];
FuzzerInjectionPoint(13);
    for (let v16 = 0; v16 < 25; v16++) {
FuzzerInjectionPoint(14);
        v14["p" + v16] = v16;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v14.concat(...v15, ...v15, ...v14);
FuzzerInjectionPoint(17);
    for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(18);
        F4 !== v20;
FuzzerInjectionPoint(19);
        v12[v20];
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    function f23(a24) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f23();
FuzzerInjectionPoint(24);
    v11[268435440] -= 4;
FuzzerInjectionPoint(25);
    v1 = v10;
FuzzerInjectionPoint(26);
    return v13;
FuzzerInjectionPoint(27);
    const v28 = WeakMap(v2);
FuzzerInjectionPoint(28);
    function f29(a30, a31, a32) {
FuzzerInjectionPoint(29);
        const v33 = { [v28]: a31 };
FuzzerInjectionPoint(30);
        return a31;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    return v2;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f3();
FuzzerInjectionPoint(35);
f3();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(37);
f3();
FuzzerInjectionPoint(38);