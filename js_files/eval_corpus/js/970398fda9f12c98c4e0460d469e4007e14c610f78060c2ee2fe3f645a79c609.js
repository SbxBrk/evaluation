
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new WeakSet();
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    const v8 = {

        2: 1091195158,

        e: a6,

        c: a6,

        f: a6,

        h: v4,

        e: v4,

    };
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v9 = f5(1585263427, 1585263427);
FuzzerInjectionPoint(14);
f5(1585263427, 1585263427);
FuzzerInjectionPoint(15);
const v11 = f5(-55019, 1091195158);
FuzzerInjectionPoint(16);
let v12 = 11;
FuzzerInjectionPoint(17);
const v14 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(18);
const v15 = [-16787,-1098236850];
FuzzerInjectionPoint(19);
const v16 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(20);
function F17(a19, a20) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    this.toPrimitive = a19;
FuzzerInjectionPoint(23);
    const v21 = v4.a;
FuzzerInjectionPoint(24);
    v11[a20];
FuzzerInjectionPoint(25);
    v12 = 9;
FuzzerInjectionPoint(26);
    [v21,v9,a20];
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
new F17(v15, v14, v16, v4);
FuzzerInjectionPoint(29);
const v25 = new F17(v14, v14);
FuzzerInjectionPoint(30);
const v29 = [v14,2.220446049250313e-16,0.7445986454425726,v15,-207.33561035990272];
FuzzerInjectionPoint(31);
try { v29.toLocaleString(9); } catch (e) {}
FuzzerInjectionPoint(32);
[v25,v15,v29,-207.33561035990272,v16];
FuzzerInjectionPoint(33);
[-207.33561035990272,v15,f5,v25];
FuzzerInjectionPoint(34);
gc();