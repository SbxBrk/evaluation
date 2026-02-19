
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F1() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F1();
FuzzerInjectionPoint(7);
const v4 = new F1();
FuzzerInjectionPoint(8);
v4?.constructor;
FuzzerInjectionPoint(9);
new F1();
FuzzerInjectionPoint(10);
[v3];
FuzzerInjectionPoint(11);
[v3,v3];
FuzzerInjectionPoint(12);
[f0,f0,F1];
FuzzerInjectionPoint(13);
const v12 = new Uint16Array(1500);
FuzzerInjectionPoint(14);
let v13 = v12[1322];
FuzzerInjectionPoint(15);
v13--;
FuzzerInjectionPoint(16);
Int16Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(17);
new Int16Array(2295);
FuzzerInjectionPoint(18);
const v20 = 2421 | 2421;
FuzzerInjectionPoint(19);
const v21 = new Uint16Array(2421);
FuzzerInjectionPoint(20);
v21.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(21);
function F23(a25, a26) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v27 = F23--;
FuzzerInjectionPoint(25);
v27 * v27;
FuzzerInjectionPoint(26);
const v29 = [5.0,1.086302118340775e+308,-4.0,1000000000.0,NaN,-8.028061503276937e+307];
FuzzerInjectionPoint(27);
const v30 = v29?.forEach;
FuzzerInjectionPoint(28);
try { new v30(v20); } catch (e) {}
FuzzerInjectionPoint(29);
v29[5] = v29;
FuzzerInjectionPoint(30);
const v35 = new Int8Array(1293);
FuzzerInjectionPoint(31);
try { v35.join(2295); } catch (e) {}
FuzzerInjectionPoint(32);
const v38 = 0 + 0;
FuzzerInjectionPoint(33);
v38 != v38;
FuzzerInjectionPoint(34);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(35);
    let v40 = 3;
FuzzerInjectionPoint(36);
    v40++;
FuzzerInjectionPoint(37);
    let v42 = 0;
FuzzerInjectionPoint(38);
    while (v42 < 5) {
FuzzerInjectionPoint(39);
        let v45 = -4294967296n;
FuzzerInjectionPoint(40);
        v45--;
FuzzerInjectionPoint(41);
        v42++;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    v40.valueOf = 10;
FuzzerInjectionPoint(44);
    const v48 = v35.join();
FuzzerInjectionPoint(45);
    const v49 = v48?.constructor;
FuzzerInjectionPoint(46);
    try { new v49(v29); } catch (e) {}
FuzzerInjectionPoint(47);
    const v52 = v48[687]?.split;
FuzzerInjectionPoint(48);
    try { new v52(v13, f0); } catch (e) {}
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);