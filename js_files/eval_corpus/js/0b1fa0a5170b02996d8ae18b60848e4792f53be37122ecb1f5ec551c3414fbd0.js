
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
[127,127,f0];
FuzzerInjectionPoint(4);
const v5 = [127,127];
FuzzerInjectionPoint(5);
try { v5.splice(127, -4294967295); } catch (e) {}
FuzzerInjectionPoint(6);
[-16,v5];
FuzzerInjectionPoint(7);
let v9 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);
FuzzerInjectionPoint(8);
const v10 = v9.value;
FuzzerInjectionPoint(9);
for (const v12 in 10) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new Set();
FuzzerInjectionPoint(12);
function f14() {
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { new f14(); } catch (e) {}
FuzzerInjectionPoint(16);
function f18() {
FuzzerInjectionPoint(17);
    function f20(a21) {
FuzzerInjectionPoint(18);
        a21 / a21;
FuzzerInjectionPoint(19);
        let v23 = f20++;
FuzzerInjectionPoint(20);
        v23++;
FuzzerInjectionPoint(21);
        return f18;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f20(-163530867);
FuzzerInjectionPoint(24);
    return f18;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f18();
FuzzerInjectionPoint(27);
f18();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(29);
f18();
FuzzerInjectionPoint(30);
new Array(5);
FuzzerInjectionPoint(31);
function f33() {
FuzzerInjectionPoint(32);
    for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(33);
        544 >>> 544;
FuzzerInjectionPoint(34);
        Math.log1p(1e-15);
FuzzerInjectionPoint(35);
        v10?.filter;
FuzzerInjectionPoint(36);
        constructor();
FuzzerInjectionPoint(37);
        Date.parse(-2.220446049250313e-16);
FuzzerInjectionPoint(38);
        try { ("minor").matchAll(v34); } catch (e) {}
FuzzerInjectionPoint(39);
        ("async")[2];
FuzzerInjectionPoint(40);
        const v52 = gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(41);
        const v53 = v52?.__defineGetter__;
FuzzerInjectionPoint(42);
        try { new v53(127, gc); } catch (e) {}
FuzzerInjectionPoint(43);
        let v55;
FuzzerInjectionPoint(44);
        try { v55 = v52.constructor(); } catch (e) {}
FuzzerInjectionPoint(45);
        v55 ?? v55;
FuzzerInjectionPoint(46);
        const v58 = new Uint8ClampedArray(544);
FuzzerInjectionPoint(47);
        v58[436] = v58;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    return f33;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f33();
FuzzerInjectionPoint(52);
const v60 = f33();
FuzzerInjectionPoint(53);
v60.b = v60;
FuzzerInjectionPoint(54);
%OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(55);
const v61 = f33();
FuzzerInjectionPoint(56);
try { v61(); } catch (e) {}
FuzzerInjectionPoint(57);