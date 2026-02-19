
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
-1501008519;
FuzzerInjectionPoint(7);
const v9 = -1228108154 - -1228108154;
FuzzerInjectionPoint(8);
v9 - v9;
FuzzerInjectionPoint(9);
-(-32466);
FuzzerInjectionPoint(10);
function f15(a16, a17, a18, a19) {
FuzzerInjectionPoint(11);
    a16 & a16;
FuzzerInjectionPoint(12);
    -a17;
FuzzerInjectionPoint(13);
    a19 - a19;
FuzzerInjectionPoint(14);
    a16 >>> a16;
FuzzerInjectionPoint(15);
    a18 % a18;
FuzzerInjectionPoint(16);
    const v34 = {

        set h(a26) {
FuzzerInjectionPoint(18);
            const v31 = new SharedArrayBuffer(8, { maxByteLength: 10 });
FuzzerInjectionPoint(19);
            new Float64Array(v31);
FuzzerInjectionPoint(20);
        },

        b: a19,

        [-496349389]: -32466,

        ...a16,

        [a18]: f0,

    };
FuzzerInjectionPoint(26);
    return v34;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f15.length;
FuzzerInjectionPoint(29);
const v36 = f15(1501008519, -4294967296, 1232598890, -1228108154);
FuzzerInjectionPoint(30);
v36[1232598890] = v36;
FuzzerInjectionPoint(31);
f15(f15, 1501008519, -496349389, -32466).h;
FuzzerInjectionPoint(32);
const v39 = f15(f15, -4294967296, 2147483647, -2);
FuzzerInjectionPoint(33);
v39[2147483647] = v39;
FuzzerInjectionPoint(34);
function f40() {
FuzzerInjectionPoint(35);
    const v42 = [536870912,4];
FuzzerInjectionPoint(36);
    try { new Math(Math); } catch (e) {}
FuzzerInjectionPoint(37);
    let v45;
FuzzerInjectionPoint(38);
    try { v45 = Math.expm1(-4294967295); } catch (e) {}
FuzzerInjectionPoint(39);
    v45++;
FuzzerInjectionPoint(40);
    const v47 = v45 - v45;
FuzzerInjectionPoint(41);
    v47 >> v47;
FuzzerInjectionPoint(42);
    Math.log2(v42);
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f40.e = f40;
FuzzerInjectionPoint(45);
f40();
FuzzerInjectionPoint(46);
const v51 = f40();
FuzzerInjectionPoint(47);
v51 ?? v51;
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f40);
FuzzerInjectionPoint(49);
f40();