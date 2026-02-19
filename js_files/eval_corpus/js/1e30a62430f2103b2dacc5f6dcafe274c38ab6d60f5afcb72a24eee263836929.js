
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-44937n ^ -44937n;
FuzzerInjectionPoint(2);
let v3 = {};
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    try { v5.join(2147483649); } catch (e) {}
FuzzerInjectionPoint(6);
    v5.toReversed();
FuzzerInjectionPoint(7);
    const v8 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(8);
    v8[2] = v8;
FuzzerInjectionPoint(9);
    const v9 = [54984];
FuzzerInjectionPoint(10);
    v8.concat(...v9, ...v9, ...v8, v9);
FuzzerInjectionPoint(11);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(12);
        v11 >>> v11;
FuzzerInjectionPoint(13);
        v11++;
FuzzerInjectionPoint(14);
        const v14 = v11 / v11;
FuzzerInjectionPoint(15);
        v14 - v14;
FuzzerInjectionPoint(16);
        const v16 = v5[v11];
FuzzerInjectionPoint(17);
        v3--;
FuzzerInjectionPoint(18);
        const v18 = v16.forEach;
FuzzerInjectionPoint(19);
        try { v18(); } catch (e) {}
FuzzerInjectionPoint(20);
        function f20(a21, a22, a23) {
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f24(a25) {
FuzzerInjectionPoint(24);
        a25 ?? a25;
FuzzerInjectionPoint(25);
        a25 ?? a25;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f24();
FuzzerInjectionPoint(28);
    try { WeakMap.toString(); } catch (e) {}
FuzzerInjectionPoint(29);
    const v31 = [-1742816516,-40008];
FuzzerInjectionPoint(30);
    try { v31.at(); } catch (e) {}
FuzzerInjectionPoint(31);
    const v33 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(32);
    try { v33(v5, v5); } catch (e) {}
FuzzerInjectionPoint(33);
    const v35 = new WeakMap();
FuzzerInjectionPoint(34);
    function f36(a37, a38, a39) {
FuzzerInjectionPoint(35);
        const v40 = { [v35]: a38, d: v33, e: v31 };
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    f36.length = f36;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f4();
FuzzerInjectionPoint(40);
f4();
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(42);
f4();
FuzzerInjectionPoint(43);