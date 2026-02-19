
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { 8: -2147483649, ..."5vs9K", ..."5vs9K" };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
/K/dvs;
FuzzerInjectionPoint(5);
new BigInt64Array(256);
FuzzerInjectionPoint(6);
const v16 = new Uint8Array(4096);
FuzzerInjectionPoint(7);
v16.valueOf = f0;
FuzzerInjectionPoint(8);
function f19(a20, a21, a22, a23) {
FuzzerInjectionPoint(9);
    a23 & a23;
FuzzerInjectionPoint(10);
    return { 233: a20 };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const t11 = f19(55, 4096, 3);
FuzzerInjectionPoint(13);
t11[Symbol.iterator] = f19;
FuzzerInjectionPoint(14);
f19(55, 4096, 3, 3);
FuzzerInjectionPoint(15);
("-1").trim()[1];
FuzzerInjectionPoint(16);
function f35(a36, a37) {
FuzzerInjectionPoint(17);
    a37 ?? a37;
FuzzerInjectionPoint(18);
    const v42 = {

        toString(a40, a41) {
FuzzerInjectionPoint(20);
            a40.toString = f0;
FuzzerInjectionPoint(21);
            a40[1242] = a40;
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    return v42;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v43 = f35();
FuzzerInjectionPoint(27);
try { v43.toString(v16); } catch (e) {}
FuzzerInjectionPoint(28);
new Int32Array();