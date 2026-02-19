
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1 ?? a1;
FuzzerInjectionPoint(3);
    a3 ?? a3;
FuzzerInjectionPoint(4);
    const v6 = a1 ?? a1;
FuzzerInjectionPoint(5);
    v6 ?? v6;
FuzzerInjectionPoint(6);
    a2 ?? a2;
FuzzerInjectionPoint(7);
    a3 ?? a3;
FuzzerInjectionPoint(8);
    const v10 = a1 ?? a1;
FuzzerInjectionPoint(9);
    v10 ?? v10;
FuzzerInjectionPoint(10);
    const v12 = a3 ?? a3;
FuzzerInjectionPoint(11);
    v12 ?? v12;
FuzzerInjectionPoint(12);
    const v14 = v12 ?? v12;
FuzzerInjectionPoint(13);
    v14 ?? v14;
FuzzerInjectionPoint(14);
    let v17;
FuzzerInjectionPoint(15);
    try { v17 = Reflect.ownKeys(f0); } catch (e) {}
FuzzerInjectionPoint(16);
    const v18 = v17 ?? v17;
FuzzerInjectionPoint(17);
    const v20 = Array();
FuzzerInjectionPoint(18);
    const v21 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(19);
    let v22;
FuzzerInjectionPoint(20);
    try { v22 = v21.map(); } catch (e) {}
FuzzerInjectionPoint(21);
    v22 ?? v22;
FuzzerInjectionPoint(22);
    const v24 = { __proto__: v20 };
FuzzerInjectionPoint(23);
    v24.c = v24;
FuzzerInjectionPoint(24);
    class C25 {

        toString(a27, a28) {
FuzzerInjectionPoint(26);
        }

    }
FuzzerInjectionPoint(28);
    const v29 = new C25();
FuzzerInjectionPoint(29);
    const v31 = v29.toString(v18, v29.constructor);
FuzzerInjectionPoint(30);
    v31 ?? v31;
FuzzerInjectionPoint(31);
    const v33 = new C25();
FuzzerInjectionPoint(32);
    const v34 = v33.toString();
FuzzerInjectionPoint(33);
    v34 ?? v34;
FuzzerInjectionPoint(34);
    let v37;
FuzzerInjectionPoint(35);
    try {
FuzzerInjectionPoint(36);
    const t0 = "toTimeString";
FuzzerInjectionPoint(37);
    v37 = t0(Reflect, v18);
FuzzerInjectionPoint(38);
    } catch (e) {}
FuzzerInjectionPoint(39);
    v37 ?? v37;
FuzzerInjectionPoint(40);
    class C39 {

    }
FuzzerInjectionPoint(42);
    const v40 = new C39();
FuzzerInjectionPoint(43);
    v40.constructor;
FuzzerInjectionPoint(44);
    class C42 {

    }
FuzzerInjectionPoint(46);
    class C43 extends C42 {

    }
FuzzerInjectionPoint(48);
    C43.g = C43;
FuzzerInjectionPoint(49);
    return f0;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
const t50 = f0();
FuzzerInjectionPoint(52);
const t51 = t50();
FuzzerInjectionPoint(53);
const v46 = t51();
FuzzerInjectionPoint(54);
f0(v46, f0, v46);
FuzzerInjectionPoint(55);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(56);
f0();