
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v5 = -4294967295 + -4294967295;
FuzzerInjectionPoint(5);
    v5 / v5;
FuzzerInjectionPoint(6);
    const v7 = -4294967295 & -4294967295;
FuzzerInjectionPoint(7);
    const v8 = v7 === v7;
FuzzerInjectionPoint(8);
    const v9 = { a: -4294967295 };
FuzzerInjectionPoint(9);
    v9.a = v9;
FuzzerInjectionPoint(10);
    let v10 = 4294967297;
FuzzerInjectionPoint(11);
    const v13 = ("function").slice();
FuzzerInjectionPoint(12);
    const v14 = v13.toString();
FuzzerInjectionPoint(13);
    v14.anchor(128);
FuzzerInjectionPoint(14);
    v14.trimEnd();
FuzzerInjectionPoint(15);
    ("xvnXh").codePointAt(C1);
FuzzerInjectionPoint(16);
    const v19 = ("xvnXh").padEnd(-4294967295);
FuzzerInjectionPoint(17);
    try { v19.startsWith(176); } catch (e) {}
FuzzerInjectionPoint(18);
    const v21 = ("xvnXh")[3];
FuzzerInjectionPoint(19);
    try { v21.toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(20);
    const v23 = 128 ?? 128;
FuzzerInjectionPoint(21);
    v23 - v23;
FuzzerInjectionPoint(22);
    let [,,v25] = v13;
FuzzerInjectionPoint(23);
    v25 == v25;
FuzzerInjectionPoint(24);
    const v27 = v25.small();
FuzzerInjectionPoint(25);
    v27.replaceAll(v8);
FuzzerInjectionPoint(26);
    const v29 = v27.replaceAll(v13, 128);
FuzzerInjectionPoint(27);
    try { v29.small(); } catch (e) {}
FuzzerInjectionPoint(28);
    v10 = 128;
FuzzerInjectionPoint(29);
    ("xvnXh").localeCompare(v13);
FuzzerInjectionPoint(30);
    const v32 = "xvnXh" ?? "xvnXh";
FuzzerInjectionPoint(31);
    let v33;
FuzzerInjectionPoint(32);
    try { v33 = v32.concat(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(33);
    v33.blink();
FuzzerInjectionPoint(34);
    v33[27] = v33;
FuzzerInjectionPoint(35);
    const v35 = v33[33];
FuzzerInjectionPoint(36);
    v35[0] = v35;
FuzzerInjectionPoint(37);
    v35[0];
FuzzerInjectionPoint(38);
    let v37 = -1.0;
FuzzerInjectionPoint(39);
    const v38 = v37 / v37;
FuzzerInjectionPoint(40);
    v38 + v38;
FuzzerInjectionPoint(41);
    let v40 = v37--;
FuzzerInjectionPoint(42);
    const v41 = v40--;
FuzzerInjectionPoint(43);
    v41 !== v41;
FuzzerInjectionPoint(44);
    return v9.a;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f3();
FuzzerInjectionPoint(47);
f3();
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(49);
f3();