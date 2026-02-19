
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { a5.fontsize("object"); } catch (e) {}
FuzzerInjectionPoint(4);
    a5[8];
FuzzerInjectionPoint(5);
    this.b = a5;
FuzzerInjectionPoint(6);
    this.d = a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F3.a = F3;
FuzzerInjectionPoint(9);
const v8 = new F3("4294967295");
FuzzerInjectionPoint(10);
let v9;
FuzzerInjectionPoint(11);
try { v9 = v8.hasOwnProperty("POSITIVE_INFINITY"); } catch (e) {}
FuzzerInjectionPoint(12);
v9 || v9;
FuzzerInjectionPoint(13);
const v11 = new F3("object");
FuzzerInjectionPoint(14);
v11.e = v11;
FuzzerInjectionPoint(15);
const v12 = new F3("4294967295");
FuzzerInjectionPoint(16);
v12.b = v12;
FuzzerInjectionPoint(17);
-4 / -4;
FuzzerInjectionPoint(18);
25282 >>> 25282;
FuzzerInjectionPoint(19);
const v18 = ["POSITIVE_INFINITY","object",25282,v11];
FuzzerInjectionPoint(20);
try { v18.pop(); } catch (e) {}
FuzzerInjectionPoint(21);
const v20 = v18[3];
FuzzerInjectionPoint(22);
v20 ?? v20;
FuzzerInjectionPoint(23);
const v22 = [3,F3,v18,F3,-4];
FuzzerInjectionPoint(24);
v22[4];
FuzzerInjectionPoint(25);
([25282,v22,F3,v22])[1];
FuzzerInjectionPoint(26);
try { ("2147483648").link(v11); } catch (e) {}
FuzzerInjectionPoint(27);
const v32 = new Float64Array(3822);
FuzzerInjectionPoint(28);
3 >> 3;
FuzzerInjectionPoint(29);
Int32Array.from(v32);
FuzzerInjectionPoint(30);
try { new Uint8ClampedArray("268435441", Uint8ClampedArray, "268435441"); } catch (e) {}
FuzzerInjectionPoint(31);
new Uint8ClampedArray(Int32Array);
FuzzerInjectionPoint(32);
647512162n & 647512162n;
FuzzerInjectionPoint(33);
const v43 = new WeakMap();
FuzzerInjectionPoint(34);
13 < 13;
FuzzerInjectionPoint(35);
function f47() {
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
[];
FuzzerInjectionPoint(38);
const v49 = `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(39);
v49 == v49;
FuzzerInjectionPoint(40);
const v51 = v49[28];
FuzzerInjectionPoint(41);
try { v51.trimLeft(); } catch (e) {}
FuzzerInjectionPoint(42);
const v53 = v49.localeCompare(v49);
FuzzerInjectionPoint(43);
v53 < v53;
FuzzerInjectionPoint(44);
const v58 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(45);
const t43 = "p";
FuzzerInjectionPoint(46);
t43[0] = "p";
FuzzerInjectionPoint(47);
const v60 = gc(v58);
FuzzerInjectionPoint(48);
v60.then(v43, Uint8ClampedArray);
FuzzerInjectionPoint(49);
const v62 = v60.finally(13);
FuzzerInjectionPoint(50);
const v63 = v62?.then;
FuzzerInjectionPoint(51);
try { new v63(v18, Int32Array); } catch (e) {}
FuzzerInjectionPoint(52);
let v65;
FuzzerInjectionPoint(53);
try { v65 = v62.constructor(13); } catch (e) {}
FuzzerInjectionPoint(54);
v65 ?? v65;
FuzzerInjectionPoint(55);
const v67 = v65 ?? v65;
FuzzerInjectionPoint(56);
v67 ?? v67;
FuzzerInjectionPoint(57);