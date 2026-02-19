
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}

function f3(a4, a5) {

    a5 ?? a5;

    try { a4(); } catch (e) {}

    const v8 = a4.isPrototypeOf(a5);

    v8 && v8;

    class C10 {

    }

    C10.name = C10;

    d8.dom = d8;

    const v12 = d8.test;

    const t12 = v12.FastCAPI;

    const v14 = new t12();

    try { v14.add_all_uint64_typed_array(d8); } catch (e) {}

    try { v14.enforce_range_compare_u64(-2147483649); } catch (e) {}

    try { v14.add_all_uint64_typed_array(); } catch (e) {}

    let v18;

    try { v18 = (-128).add_all_uint64_typed_array(C10); } catch (e) {}

    v18 ?? v18;

    v18 ?? v18;

    return v12;

}

f3(f3);

class C22 {

    e = f3;

}

%OptimizeFunctionOnNextCall(f3);

const v23 = new C22();

v23.e(C2);