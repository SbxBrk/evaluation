
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    let v2 = v1.toReversed();
FuzzerInjectionPoint(4);
    const v3 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v6 = [54984];
FuzzerInjectionPoint(8);
    const v7 = [1000000000000.0,1.707640977331252];
FuzzerInjectionPoint(9);
    function f8(a9, a10) {
FuzzerInjectionPoint(10);
        const v12 = Array();
FuzzerInjectionPoint(11);
        const v13 = { __proto__: v12 };
FuzzerInjectionPoint(12);
        v13[Symbol.isConcatSpreadable] = Array;
FuzzerInjectionPoint(13);
        const v16 = v13.concat();
FuzzerInjectionPoint(14);
        v16[0] = v16;
FuzzerInjectionPoint(15);
        return v16.push(v7);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v19 = f8(f8(f8, v7));
FuzzerInjectionPoint(18);
    v3.concat(v6);
FuzzerInjectionPoint(19);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(20);
        v2++;
FuzzerInjectionPoint(21);
        v1[v21];
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f24(a25) {
FuzzerInjectionPoint(24);
        return v7;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f24(v19);
FuzzerInjectionPoint(27);
    WeakMap.toString = f4;
FuzzerInjectionPoint(28);
    function f28(a29, a30, a31) {
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f28.length = f28;
FuzzerInjectionPoint(31);
    return v7;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f0();
FuzzerInjectionPoint(34);
f0();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(36);
f0();
FuzzerInjectionPoint(37);