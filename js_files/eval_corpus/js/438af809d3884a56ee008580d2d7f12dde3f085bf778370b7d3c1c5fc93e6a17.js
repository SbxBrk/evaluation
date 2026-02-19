
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = Symbol.toPrimitive;
FuzzerInjectionPoint(5);
WeakMap[v7] = f1;
FuzzerInjectionPoint(6);
const v8 = new WeakMap();
FuzzerInjectionPoint(7);
function f9(a10) {
FuzzerInjectionPoint(8);
    v8[a10] %= a10;
FuzzerInjectionPoint(9);
    v7.length = 2147483647;
FuzzerInjectionPoint(10);
    return WeakMap;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v8[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(13);
const v15 = [v8,[v8,v8,WeakMap],v8];
FuzzerInjectionPoint(14);
[v15,v15,v15,v15];
FuzzerInjectionPoint(15);
const v19 = new Array(0);
FuzzerInjectionPoint(16);
try { v19.forEach(Array); } catch (e) {}
FuzzerInjectionPoint(17);
function f21() {
FuzzerInjectionPoint(18);
    return v19;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
/[^123]/dgy;
FuzzerInjectionPoint(21);
/R(x)(x)(x)\1(?=a){9,10}a[x]+/msgy;
FuzzerInjectionPoint(22);
/IM/usg;
FuzzerInjectionPoint(23);
Date.valueOf = f1;
FuzzerInjectionPoint(24);
try { new Date(v15, Date, v15, v15, 0, v15, v8); } catch (e) {}
FuzzerInjectionPoint(25);
const v27 = new Date(Date);
FuzzerInjectionPoint(26);
try { v27.setDate(v8); } catch (e) {}
FuzzerInjectionPoint(27);
v27.setUTCFullYear(v27, Date);
FuzzerInjectionPoint(28);