
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a5[8];
FuzzerInjectionPoint(4);
    this.b = a5;
FuzzerInjectionPoint(5);
    this.d = a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = new F3("4294967295");
FuzzerInjectionPoint(8);
try { v7.hasOwnProperty("POSITIVE_INFINITY"); } catch (e) {}
FuzzerInjectionPoint(9);
const v9 = new F3("object");
FuzzerInjectionPoint(10);
const v10 = new F3("4294967295");
FuzzerInjectionPoint(11);
v10.b = v10;
FuzzerInjectionPoint(12);
-4 / -4;
FuzzerInjectionPoint(13);
const v15 = ["POSITIVE_INFINITY","object",25282,v9];
FuzzerInjectionPoint(14);
v15[3];
FuzzerInjectionPoint(15);
const v17 = [3,F3,v15,F3,-4];
FuzzerInjectionPoint(16);
[25282,v17,F3,v17];
FuzzerInjectionPoint(17);
const v24 = new Float64Array(3822);
FuzzerInjectionPoint(18);
3 >> 3;
FuzzerInjectionPoint(19);
Int32Array.from(v24);
FuzzerInjectionPoint(20);
const v29 = new Int32Array(3);
FuzzerInjectionPoint(21);
try { new Uint8ClampedArray("268435441", Uint8ClampedArray, "268435441"); } catch (e) {}
FuzzerInjectionPoint(22);
new Uint8ClampedArray(v29);
FuzzerInjectionPoint(23);
const v35 = new WeakMap();
FuzzerInjectionPoint(24);
function f38() {
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
[];
FuzzerInjectionPoint(27);
const v40 = `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(28);
v40[28];
FuzzerInjectionPoint(29);
const v42 = v40.localeCompare(v40);
FuzzerInjectionPoint(30);
v42 < v42;
FuzzerInjectionPoint(31);
const v47 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(32);
const t30 = "p";
FuzzerInjectionPoint(33);
t30[0] = "p";
FuzzerInjectionPoint(34);
const v49 = gc(v47);
FuzzerInjectionPoint(35);
v49.then(v35, Uint8ClampedArray);
FuzzerInjectionPoint(36);
const v51 = v49.finally(13);
FuzzerInjectionPoint(37);
const v52 = v51?.then;
FuzzerInjectionPoint(38);
try { new v52(v15, v29); } catch (e) {}
FuzzerInjectionPoint(39);
let v54;
FuzzerInjectionPoint(40);
try { v54 = v51.constructor(13); } catch (e) {}
FuzzerInjectionPoint(41);
v54 ?? v54;
FuzzerInjectionPoint(42);