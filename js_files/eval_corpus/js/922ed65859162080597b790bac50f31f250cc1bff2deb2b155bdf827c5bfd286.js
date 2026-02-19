
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F1() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F1();
FuzzerInjectionPoint(8);
const v4 = new F1();
FuzzerInjectionPoint(9);
function f5() {
FuzzerInjectionPoint(10);
    function f6(a7) {
FuzzerInjectionPoint(11);
        const v8 = a7?.constructor;
FuzzerInjectionPoint(12);
        try { new v8(f6, v8, f6, f0); } catch (e) {}
FuzzerInjectionPoint(13);
        let v10 = 6;
FuzzerInjectionPoint(14);
        v10--;
FuzzerInjectionPoint(15);
        function f12() {
FuzzerInjectionPoint(16);
            return f12;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        const v14 = f12.toString(v4, f0, v10, v4, f6).constructor;
FuzzerInjectionPoint(19);
        try { new v14(); } catch (e) {}
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f6(v4);
FuzzerInjectionPoint(22);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(23);
        a19 ?? a19;
FuzzerInjectionPoint(24);
        const v23 = f6 * 23588;
FuzzerInjectionPoint(25);
        const v24 = v23 ** v23;
FuzzerInjectionPoint(26);
        v24 + v24;
FuzzerInjectionPoint(27);
        const v26 = v24 + v24;
FuzzerInjectionPoint(28);
        v26 * v26;
FuzzerInjectionPoint(29);
        return f6;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    let v28;
FuzzerInjectionPoint(32);
    try { v28 = f17(f17, f6, f17); } catch (e) {}
FuzzerInjectionPoint(33);
    v28.arguments = v28;
FuzzerInjectionPoint(34);
    Uint8ClampedArray.name;
FuzzerInjectionPoint(35);
    const v33 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(36);
    const v34 = v33.indexOf(1281337352);
FuzzerInjectionPoint(37);
    let v35;
FuzzerInjectionPoint(38);
    try { v35 = new v28(v3); } catch (e) {}
FuzzerInjectionPoint(39);
    try { v35.constructor(v34); } catch (e) {}
FuzzerInjectionPoint(40);
    f17();
FuzzerInjectionPoint(41);
    return f5;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f5();
FuzzerInjectionPoint(44);
const v39 = f5();
FuzzerInjectionPoint(45);
v39.c = v39;
FuzzerInjectionPoint(46);
function f40() {
FuzzerInjectionPoint(47);
    const v41 = {};
FuzzerInjectionPoint(48);
    return v3;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f5();
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(52);
f5();
FuzzerInjectionPoint(53);